import { subscribeToQueue } from "./rabbit.js";
import sendEmail from "../utils/email.js";
function startListener() {
  subscribeToQueue("user_created", async (msg) => {
    const {
      email,
      role,
      fullname: { firstName, lastName },
    } = msg;
    const template = `Hello ${firstName} ${lastName},\n\nWelcome to our platform! Your role is: ${role}.\n\nBest regards,\nThe Team`;
    await sendEmail(email, "Welcome to Our Platform", template);
  });
}


export default startListener