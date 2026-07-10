# Google Sheets Phone Number Extractor

This Python script extracts phone numbers from a Google Sheets document and saves them to an Excel file.

## Features

- 🔍 **Smart Phone Detection**: Recognizes various phone number formats (US, international, with/without formatting)
- 📊 **Excel Output**: Saves extracted numbers to a well-formatted Excel file
- 🔐 **Secure Authentication**: Uses Google Service Account for API access
- 📝 **Comprehensive Logging**: Detailed logging for debugging and monitoring
- 🛡️ **Error Handling**: Robust error handling and validation

## Setup Instructions

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Google Cloud Setup

1. **Create a Google Cloud Project**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one

2. **Enable Google Sheets API**
   - Navigate to "APIs & Services" > "Library"
   - Search for "Google Sheets API" and enable it
   - Also enable "Google Drive API" (required for file access)

3. **Create Service Account Credentials**
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "Service Account"
   - Fill in the service account details
   - Click "Create and Continue"
   - Skip the optional steps and click "Done"

4. **Generate Key File**
   - Click on the created service account
   - Go to "Keys" tab
   - Click "Add Key" > "Create new key"
   - Choose "JSON" format and download the file
   - Rename the downloaded file to `credentials.json`
   - Place it in the same directory as the script

5. **Share Your Google Sheet**
   - Open your Google Sheet
   - Click "Share" button
   - Add the service account email (found in the credentials.json file) as an editor
   - The email looks like: `your-service-account@your-project.iam.gserviceaccount.com`

## Usage

### Command Line Usage

```bash
python interview.py "https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit"
```

### With Custom Options

```bash
# Specify custom credentials file
python interview.py "https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit" --credentials my_credentials.json

# Specify custom output file
python interview.py "https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit" --output my_phone_numbers.xlsx

# Combine options
python interview.py "https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit" -c my_credentials.json -o output.xlsx
```

### Programmatic Usage

```python
from interview import PhoneNumberExtractor

# Initialize extractor
extractor = PhoneNumberExtractor('credentials.json')

# Extract phone numbers from sheet
phone_numbers = extractor.extract_phone_numbers_from_sheet('https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID/edit')

# Save to Excel
extractor.save_to_excel(phone_numbers, 'output.xlsx')
```

## Supported Phone Number Formats

The script recognizes various phone number formats:

- `(123) 456-7890`
- `123-456-7890`
- `123.456.7890`
- `123 456 7890`
- `+1 123 456 7890`
- `+1234567890`
- `1234567890`
- International formats with country codes

## Output

The script creates an Excel file with:
- **Serial Number**: Sequential numbering
- **Phone Numbers**: Extracted phone numbers
- **Count**: Count column for analysis
- Auto-adjusted column widths for better readability

## Troubleshooting

### Common Issues

1. **"Credentials file not found"**
   - Make sure `credentials.json` is in the same directory as the script
   - Check the file name is exactly `credentials.json`

2. **"Permission denied" or "Sheet not found"**
   - Ensure you've shared the Google Sheet with the service account email
   - Verify the Google Sheets API is enabled in your Google Cloud project

3. **"No phone numbers found"**
   - Check if your sheet contains phone numbers in recognizable formats
   - The script searches all cells in the first worksheet

4. **Authentication errors**
   - Verify your service account has the correct permissions
   - Make sure the JSON credentials file is valid and not corrupted

### Getting Help

If you encounter issues:
1. Check the console output for detailed error messages
2. Verify all setup steps were completed correctly
3. Test with a simple Google Sheet containing phone numbers

## Security Notes

- Keep your `credentials.json` file secure and never commit it to version control
- The service account only needs access to the specific sheets you want to process
- Consider using environment variables for production deployments
