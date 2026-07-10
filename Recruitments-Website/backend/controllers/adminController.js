import Admin from "../models/Admin.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const HARDCODED_ADMINS = [
  {
    usernameEnv: "ADMIN_SUPERADMIN_USERNAME",
    email: "superadmin@hrcc.com",
    passwordEnv: "ADMIN_SUPERADMIN_PASSWORD",
    role: "super_admin",
    domain: null,
  },
  {
    usernameEnv: "ADMIN_CREATIVE_LEAD_USERNAME",
    email: "creative@hrcc.com",
    passwordEnv: "ADMIN_CREATIVE_LEAD_PASSWORD",
    role: "creative_lead",
    domain: "creative",
  },
  {
    usernameEnv: "ADMIN_CORPORATE_LEAD_USERNAME",
    email: "corporate@hrcc.com",
    passwordEnv: "ADMIN_CORPORATE_LEAD_PASSWORD",
    role: "corporate_lead",
    domain: "corporate",
  },
  {
    usernameEnv: "ADMIN_TECHNICAL_LEAD_USERNAME",
    email: "technical@hrcc.com",
    passwordEnv: "ADMIN_TECHNICAL_LEAD_PASSWORD",
    role: "technical_lead",
    domain: "technical",
  },
];

// Initialize hardcoded admins
const initializeAdmins = async () => {
  try {
    for (const adminData of HARDCODED_ADMINS) {
      const envUsername = process.env[adminData.usernameEnv];
      const plainPassword = process.env[adminData.passwordEnv];
      const email = adminData.email;

      if (!envUsername || !plainPassword) {
        console.warn(
          `Skipping creation of admin for role '${adminData.role}' because one or more env vars (${adminData.usernameEnv}, ${adminData.passwordEnv}) are not set.`
        );
        continue;
      }

      // Check if admin already exists
      const existingAdmin = await Admin.findOne({
        $or: [{ username: envUsername }, { email }],
      });

      if (!existingAdmin) {
        // Hash password
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);

        // Create admin
        await Admin.create({
          username: envUsername,
          email,
          password: hashedPassword,
          role: adminData.role,
          domain: adminData.domain,
          isActive: true,
        });

        console.log(`✅ Created admin for role: ${adminData.role}`);
      }
    }
  } catch (error) {
    console.error("Error initializing admins:", error);
  }
};

// Export the function to be called after database connection
export { initializeAdmins };

// Generate JWT token
const generateToken = (adminId, role, domain = null) => {
  const payload = { adminId, role };
  if (domain) payload.domain = domain;
  
  return jwt.sign(payload, process.env.JWT_SECRET || "your-secret-key", {
    expiresIn: "24h",
  });
};

// Admin login
export const adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    // Check hardcoded admins first (usernames/passwords via env, emails hardcoded)
    const matchedAdminConfig = HARDCODED_ADMINS.find((config) => {
      const envUsername = process.env[config.usernameEnv];
      return username === envUsername || username === config.email;
    });

    if (matchedAdminConfig) {
      const envUsername = process.env[matchedAdminConfig.usernameEnv];
      const email = matchedAdminConfig.email;
      const expectedPassword = process.env[matchedAdminConfig.passwordEnv];

      if (expectedPassword && expectedPassword === password) {
        // Find or create the admin in database
        let admin = await Admin.findOne({
          $or: [{ username: envUsername }, { email }],
        });

        if (!admin) {
          // Create admin if not exists
          const saltRounds = 10;
          const hashedPassword = await bcrypt.hash(expectedPassword, saltRounds);
          
          admin = await Admin.create({
            username: envUsername,
            email,
            password: hashedPassword,
            role: matchedAdminConfig.role,
            domain: matchedAdminConfig.domain,
            isActive: true,
          });
        }

        // Update last login
        admin.lastLogin = new Date();
        await admin.save();

        // Generate token
        const token = generateToken(admin._id, admin.role, admin.domain);

        // Return admin data (without password)
        const adminData = {
          id: admin._id,
          username: admin.username,
          email: admin.email,
          role: admin.role,
          domain: admin.domain,
          lastLogin: admin.lastLogin,
        };

        return res.status(200).json({
          message: "Login successful",
          token,
          admin: adminData,
        });
      }
    }

    // Fallback to database lookup for other admins
    const admin = await Admin.findOne({
      $or: [{ username }, { email: username }],
      isActive: true,
    });

    if (!admin) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, admin.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Update last login
    admin.lastLogin = new Date();
    await admin.save();

    // Generate token
    const token = generateToken(admin._id, admin.role, admin.domain);

    // Return admin data (without password)
    const adminData = {
      id: admin._id,
      username: admin.username,
      email: admin.email,
      role: admin.role,
      domain: admin.domain,
      lastLogin: admin.lastLogin,
    };

    res.status(200).json({
      message: "Login successful",
      token,
      admin: adminData,
    });
  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};



// Get admin profile
export const getAdminProfile = async (req, res) => {
  try {
    const admin = await Admin.findById(req.adminId).select("-password");
    
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.status(200).json({
      message: "Admin profile retrieved successfully",
      admin,
    });
  } catch (error) {
    console.error("Get admin profile error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Admin logout
export const adminLogout = async (req, res) => {
  try {
    // Since we're using JWT tokens, logout is primarily handled on the client side
    // by removing the token from storage. However, we can add server-side logic here
    // for future enhancements like token blacklisting or session tracking.
    
    const adminId = req.adminId;
    
    if (adminId) {
      // Optional: Update last logout time or add to blacklist
      // For now, we'll just log the logout event
      console.log(`Admin ${adminId} logged out at ${new Date()}`);
    }

    res.status(200).json({
      message: "Logout successful",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Admin logout error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get all shortlisted emails across all domains
export const getAllShortlistedEmails = async (req, res) => {
  try {
    // Get shortlisted users from all domains
    const [technicalUsers, creativeUsers, corporateUsers] = await Promise.all([
      User.find({ domain: "Technical", status: "shortlisted" })
        .select("name email srmEmail regNo domain branch yearOfStudy")
        .sort({ createdAt: -1 }),
      User.find({ domain: "Creatives", status: "shortlisted" })
        .select("name email srmEmail regNo domain branch yearOfStudy")
        .sort({ createdAt: -1 }),
      User.find({ domain: "Corporates", status: "shortlisted" })
        .select("name email srmEmail regNo domain branch yearOfStudy")
        .sort({ createdAt: -1 })
    ]);

    // Combine all users
    const allUsers = [...technicalUsers, ...creativeUsers, ...corporateUsers];
    
    // Extract emails (prefer email over srmEmail)
    const emails = allUsers.map(user => user.email || user.srmEmail).filter(Boolean);
    
    // Get counts by domain
    const domainCounts = {
      technical: technicalUsers.length,
      creative: creativeUsers.length,
      corporate: corporateUsers.length,
      total: allUsers.length
    };

    res.status(200).json({
      message: "All shortlisted emails retrieved successfully",
      emails,
      users: allUsers,
      domainCounts,
      totalEmails: emails.length
    });
  } catch (error) {
    console.error("Get all shortlisted emails error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Generate email content for Gmail
export const generateEmailContent = async (req, res) => {
  try {
    // Get shortlisted users from all domains
    const [technicalUsers, creativeUsers, corporateUsers] = await Promise.all([
      User.find({ domain: "Technical", status: "shortlisted" })
        .select("name email srmEmail regNo domain branch yearOfStudy")
        .sort({ createdAt: -1 }),
      User.find({ domain: "Creatives", status: "shortlisted" })
        .select("name email srmEmail regNo domain branch yearOfStudy")
        .sort({ createdAt: -1 }),
      User.find({ domain: "Corporates", status: "shortlisted" })
        .select("name email srmEmail regNo domain branch yearOfStudy")
        .sort({ createdAt: -1 })
    ]);

    // Combine all users
    const allUsers = [...technicalUsers, ...creativeUsers, ...corporateUsers];
    
    // Extract emails (prefer email over srmEmail)
    const emails = allUsers.map(user => user.email || user.srmEmail).filter(Boolean);
    
    // Read HTML template
    const templatePath = path.join(__dirname, '../utils/shortlisted_email_template.html');
    let htmlTemplate = '';
    
    try {
      htmlTemplate = fs.readFileSync(templatePath, 'utf8');
    } catch (error) {
      console.error('Error reading email template:', error);
      // Fallback to simple HTML
      htmlTemplate = `
        <html>
          <body>
            <h2>Congratulations!</h2>
            <p>Dear {{name}},</p>
            <p>You have been shortlisted for HRCC recruitment in the {{domain}} domain.</p>
            <p>Registration Number: {{regNo}}</p>
            <p>We will contact you soon with further instructions.</p>
            <br>
            <p>Best regards,<br>HRCC Team</p>
          </body>
        </html>
      `;
    }

    // Generate Gmail URL (simplified to avoid URL length limits)
    const emailList = emails.join(',');
    const subject = encodeURIComponent('HRCC Recruitment - Congratulations! You\'ve Been Shortlisted!');
    
    // Create a simple text body for Gmail (HTML will be in the template)
    const simpleBody = `Dear Shortlisted Candidates,

Congratulations! You have been shortlisted for HRCC recruitment.

Please check your email for the detailed notification with next steps.

Best regards,
HRCC Team`;
    
    const body = encodeURIComponent(simpleBody);
    
        const gmailUrl = `https://mail.google.com/mail/?view=cm&to=${emailList}&su=${subject}&body=${body}`;
    
    // Create a sample email body for display (you can customize this)
    const sampleUser = allUsers[0] || { name: 'Candidate', regNo: 'RA123456789', domain: 'Technical' };
    const emailBody = htmlTemplate
      .replace(/\{\{name\}\}/g, sampleUser.name)
      .replace(/\{\{regNo\}\}/g, sampleUser.regNo)
      .replace(/\{\{domain\}\}/g, sampleUser.domain);

    // Get counts by domain
    const domainCounts = {
      technical: technicalUsers.length,
      creative: creativeUsers.length,
      corporate: corporateUsers.length,
      total: allUsers.length
    };

    res.status(200).json({
      message: "Email content generated successfully",
      gmailUrl,
      emails,
      domainCounts,
      totalEmails: emails.length,
      emailBody: emailBody
    });
  } catch (error) {
    console.error("Generate email content error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export default {
  adminLogin,
  getAdminProfile,
  adminLogout,
  getAllShortlistedEmails,
  generateEmailContent,
};
