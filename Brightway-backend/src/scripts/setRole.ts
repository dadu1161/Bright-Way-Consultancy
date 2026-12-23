import { getConfig } from '../config/env'; // must stay the first import: it loads .env
import mongoose from 'mongoose';
import User, { ROLES, Role } from '../models/user.model';

// Usage: npm run set-role -- someone@example.com admin
// The account must already exist (register it on the site first).
async function main() {
  const [email, role] = process.argv.slice(2);
  if (!email || !ROLES.includes(role as Role)) {
    throw new Error(`Usage: npm run set-role -- <email> <${ROLES.join('|')}>`);
  }
  await mongoose.connect(getConfig().mongoUri);
  try {
    const user = await User.findOneAndUpdate({ email: email.trim().toLowerCase() }, { role }, { new: true });
    if (!user) throw new Error(`No account found for ${email}`);
    console.log(`${user.email} is now ${user.role}`);
  } finally {
    await mongoose.disconnect();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
