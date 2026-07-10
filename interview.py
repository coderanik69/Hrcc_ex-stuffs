#!/usr/bin/env python3
"""
Google Sheets Phone Number Extractor

This script extracts phone numbers from a Google Sheets document
and saves them to an Excel file.

Requirements:
- pip install gspread pandas openpyxl

Setup:
1. Create a Google Cloud Project
2. Enable Google Sheets API
3. Create credentials (Service Account)
4. Download the JSON key file
5. Share your Google Sheet with the service account email
"""

import gspread
import pandas as pd
import re
from google.oauth2.service_account import Credentials
import argparse
import sys
from typing import List, Set
import logging

# Set up logging
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

class PhoneNumberExtractor:
    def __init__(self, credentials_file: str = 'credentials.json'):
        """
        Initialize the PhoneNumberExtractor with Google Sheets credentials.
        
        Args:
            credentials_file: Path to the Google Service Account JSON credentials file
        """
        self.credentials_file = credentials_file
        self.gc = None
        self._setup_credentials()
    
    def _setup_credentials(self):
        """Set up Google Sheets API credentials."""
        try:
            # Define the scope for Google Sheets API
            scope = [
                'https://spreadsheets.google.com/feeds',
                'https://www.googleapis.com/auth/drive'
            ]
            
            # Load credentials from the service account file
            creds = Credentials.from_service_account_file(self.credentials_file, scopes=scope)
            self.gc = gspread.authorize(creds)
            logger.info("Successfully authenticated with Google Sheets API")
            
        except FileNotFoundError:
            logger.error(f"Credentials file '{self.credentials_file}' not found!")
            logger.error("Please download your service account JSON key file and place it in the script directory.")
            sys.exit(1)
        except Exception as e:
            logger.error(f"Error setting up credentials: {e}")
            sys.exit(1)
    
    def extract_phone_numbers(self, text: str) -> Set[str]:
        """
        Extract phone numbers from text using regex patterns.
        
        Args:
            text: Input text to search for phone numbers
            
        Returns:
            Set of unique phone numbers found
        """
        phone_numbers = set()
        
        # Common phone number patterns
        patterns = [
            # US/International formats
            r'\+?1?[-.\s]?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})',
            # International formats
            r'\+?([0-9]{1,3})[-.\s]?([0-9]{2,4})[-.\s]?([0-9]{2,4})[-.\s]?([0-9]{2,4})',
            # Simple 10-digit format
            r'\b([0-9]{10})\b',
            # Format with dashes
            r'([0-9]{3})-([0-9]{3})-([0-9]{4})',
            # Format with dots
            r'([0-9]{3})\.([0-9]{3})\.([0-9]{4})',
            # Format with spaces
            r'([0-9]{3})\s([0-9]{3})\s([0-9]{4})',
            # Format with parentheses
            r'\(([0-9]{3})\)\s?([0-9]{3})-([0-9]{4})',
        ]
        
        for pattern in patterns:
            matches = re.findall(pattern, text)
            for match in matches:
                if isinstance(match, tuple):
                    # Join tuple elements and clean
                    phone = ''.join(match)
                else:
                    phone = match
                
                # Clean and validate phone number
                cleaned_phone = re.sub(r'[^\d]', '', phone)
                
                # Basic validation - should be 10-15 digits
                if 10 <= len(cleaned_phone) <= 15:
                    phone_numbers.add(cleaned_phone)
        
        return phone_numbers
    
    def get_sheet_from_url(self, sheet_url: str):
        """
        Open a Google Sheet from URL.
        
        Args:
            sheet_url: Google Sheets URL
            
        Returns:
            Google Sheets worksheet object
        """
        try:
            # Extract sheet ID from URL
            sheet_id = self._extract_sheet_id(sheet_url)
            
            # Open the sheet
            sheet = self.gc.open_by_key(sheet_id).sheet1  # Use first worksheet
            logger.info(f"Successfully opened Google Sheet")
            return sheet
            
        except Exception as e:
            logger.error(f"Error opening Google Sheet: {e}")
            raise
    
    def _extract_sheet_id(self, url: str) -> str:
        """
        Extract sheet ID from Google Sheets URL.
        
        Args:
            url: Google Sheets URL
            
        Returns:
            Sheet ID
        """
        # Pattern to extract sheet ID from various Google Sheets URL formats
        patterns = [
            r'/spreadsheets/d/([a-zA-Z0-9-_]+)',
            r'id=([a-zA-Z0-9-_]+)',
            r'key=([a-zA-Z0-9-_]+)'
        ]
        
        for pattern in patterns:
            match = re.search(pattern, url)
            if match:
                return match.group(1)
        
        raise ValueError("Could not extract sheet ID from URL")
    
    def extract_phone_numbers_from_sheet(self, sheet_url: str) -> List[str]:
        """
        Extract all phone numbers from a Google Sheet.
        
        Args:
            sheet_url: Google Sheets URL
            
        Returns:
            List of unique phone numbers
        """
        sheet = self.get_sheet_from_url(sheet_url)
        
        # Get all values from the sheet
        all_values = sheet.get_all_values()
        
        phone_numbers = set()
        
        # Process each cell for phone numbers
        for row in all_values:
            for cell in row:
                if cell:  # Skip empty cells
                    found_numbers = self.extract_phone_numbers(cell)
                    phone_numbers.update(found_numbers)
        
        logger.info(f"Found {len(phone_numbers)} unique phone numbers")
        return sorted(list(phone_numbers))
    
    def save_to_excel(self, phone_numbers: List[str], output_file: str = 'extracted_phone_numbers.xlsx'):
        """
        Save phone numbers to an Excel file.
        
        Args:
            phone_numbers: List of phone numbers to save
            output_file: Output Excel file path
        """
        try:
            # Create DataFrame
            df = pd.DataFrame({
                'Phone Numbers': phone_numbers,
                'Count': [1] * len(phone_numbers)  # Add count column for analysis
            })
            
            # Add index starting from 1
            df.index = df.index + 1
            df.index.name = 'Serial Number'
            
            # Save to Excel
            with pd.ExcelWriter(output_file, engine='openpyxl') as writer:
                df.to_excel(writer, sheet_name='Phone Numbers', index=True)
                
                # Get the workbook and worksheet
                workbook = writer.book
                worksheet = writer.sheets['Phone Numbers']
                
                # Auto-adjust column widths
                for column in worksheet.columns:
                    max_length = 0
                    column_letter = column[0].column_letter
                    for cell in column:
                        try:
                            if len(str(cell.value)) > max_length:
                                max_length = len(str(cell.value))
                        except:
                            pass
                    adjusted_width = min(max_length + 2, 50)
                    worksheet.column_dimensions[column_letter].width = adjusted_width
            
            logger.info(f"Phone numbers saved to '{output_file}'")
            
        except Exception as e:
            logger.error(f"Error saving to Excel: {e}")
            raise

def main():
    """Main function to run the phone number extraction."""
    parser = argparse.ArgumentParser(description='Extract phone numbers from Google Sheets and save to Excel')
    parser.add_argument('sheet_url', help='Google Sheets URL')
    parser.add_argument('--credentials', '-c', default='credentials.json', 
                       help='Path to Google Service Account credentials JSON file')
    parser.add_argument('--output', '-o', default='extracted_phone_numbers.xlsx',
                       help='Output Excel file path')
    
    args = parser.parse_args()
    
    try:
        # Initialize extractor
        extractor = PhoneNumberExtractor(args.credentials)
        
        # Extract phone numbers
        logger.info("Extracting phone numbers from Google Sheet...")
        phone_numbers = extractor.extract_phone_numbers_from_sheet(args.sheet_url)
        
        if not phone_numbers:
            logger.warning("No phone numbers found in the Google Sheet")
            return
        
        # Save to Excel
        logger.info("Saving phone numbers to Excel file...")
        extractor.save_to_excel(phone_numbers, args.output)
        
        logger.info(f"Successfully extracted {len(phone_numbers)} phone numbers and saved to '{args.output}'")
        
    except Exception as e:
        logger.error(f"Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    # Example usage (uncomment to test with a specific URL)
    # sheet_url = "https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit"
    # extractor = PhoneNumberExtractor()
    # phone_numbers = extractor.extract_phone_numbers_from_sheet(sheet_url)
    # extractor.save_to_excel(phone_numbers)
    
    main()
