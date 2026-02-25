
import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";

const DATA_DIR = path.join(process.cwd(), "data");
const ADMIN_FILE = path.join(DATA_DIR, "admin.json");
const CUSTOMER_FILE = path.join(DATA_DIR, "customers.json");
const OTP_FILE = path.join(DATA_DIR, "otps.json");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}

// Initial default credentials
const DEFAULT_EMAIL = "oracletech222@gmail.com";
const DEFAULT_PASSWORD = "Adm!n-2026-9qB7#Xf";

interface AdminData {
  email: string;
  passwordHash: string;
}

interface CustomerData {
  id: string;
  email: string;
  name?: string;
  passwordHash: string;
  createdAt: string;
}

interface OTPData {
  [email: string]: {
    otp: string;
    expiresAt: number;
  };
}

export async function ensureAdminInitialized() {
  if (!fs.existsSync(ADMIN_FILE)) {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(DEFAULT_PASSWORD, salt);
    const data: AdminData = {
      email: DEFAULT_EMAIL,
      passwordHash,
    };
    fs.writeFileSync(ADMIN_FILE, JSON.stringify(data, null, 2));
  }
}

export async function verifyCredentials(email: string, password: string): Promise<boolean> {
  await ensureAdminInitialized();
  
  const fileContent = fs.readFileSync(ADMIN_FILE, "utf-8");
  const data: AdminData = JSON.parse(fileContent);

  if (email !== data.email) return false;
  
  return bcrypt.compare(password, data.passwordHash);
}

// --- Customer Auth Functions ---

export function getCustomers(): CustomerData[] {
  if (!fs.existsSync(CUSTOMER_FILE)) return [];
  try {
    const content = fs.readFileSync(CUSTOMER_FILE, "utf-8");
    return JSON.parse(content);
  } catch {
    return [];
  }
}

export function saveCustomers(customers: CustomerData[]) {
  fs.writeFileSync(CUSTOMER_FILE, JSON.stringify(customers, null, 2));
}

export async function createCustomer(email: string, password: string, name?: string): Promise<{ success: boolean; error?: string }> {
  const customers = getCustomers();
  
  if (customers.some(c => c.email.toLowerCase() === email.toLowerCase())) {
    return { success: false, error: "Email already exists" };
  }

  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);
  
  const newCustomer: CustomerData = {
    id: Date.now().toString(),
    email,
    name,
    passwordHash,
    createdAt: new Date().toISOString(),
  };
  
  customers.push(newCustomer);
  saveCustomers(customers);
  
  return { success: true };
}

export async function verifyCustomer(email: string, password: string): Promise<CustomerData | null> {
  const customers = getCustomers();
  const customer = customers.find(c => c.email.toLowerCase() === email.toLowerCase());
  
  if (!customer) return null;
  
  const isValid = await bcrypt.compare(password, customer.passwordHash);
  return isValid ? customer : null;
}

export async function updatePassword(email: string, newPassword: string): Promise<boolean> {
  await ensureAdminInitialized();
  
  const fileContent = fs.readFileSync(ADMIN_FILE, "utf-8");
  const data: AdminData = JSON.parse(fileContent);

  if (email !== data.email) return false;

  const salt = await bcrypt.genSalt(10);
  data.passwordHash = await bcrypt.hash(newPassword, salt);
  
  fs.writeFileSync(ADMIN_FILE, JSON.stringify(data, null, 2));
  return true;
}

export function saveOTP(email: string, otp: string) {
  let otps: OTPData = {};
  if (fs.existsSync(OTP_FILE)) {
    try {
      otps = JSON.parse(fs.readFileSync(OTP_FILE, "utf-8"));
    } catch {
      otps = {};
    }
  }

  // Expires in 10 minutes
  otps[email] = {
    otp,
    expiresAt: Date.now() + 10 * 60 * 1000,
  };

  fs.writeFileSync(OTP_FILE, JSON.stringify(otps, null, 2));
}

export function verifyOTP(email: string, otp: string): boolean {
  if (!fs.existsSync(OTP_FILE)) return false;

  const otps: OTPData = JSON.parse(fs.readFileSync(OTP_FILE, "utf-8"));
  const data = otps[email];

  if (!data) return false;
  if (Date.now() > data.expiresAt) return false;
  if (data.otp !== otp) return false;

  // Clear OTP after successful verification
  delete otps[email];
  fs.writeFileSync(OTP_FILE, JSON.stringify(otps, null, 2));
  
  return true;
}
