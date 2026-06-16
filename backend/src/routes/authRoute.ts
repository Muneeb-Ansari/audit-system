// import express from "express";
// import cors from "cors";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";

// const app = express();
// app.use(cors());
// app.use(express.json());

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

app.post("/api/auth/google", async (req, res) => {
  try {
    const { token } = req.body;

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    const user = {
      name: payload.name,
      email: payload.email,
      picture: payload.picture,
      googleId: payload.sub,
    };

    // create your own JWT
    const appToken = jwt.sign(user, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.json({
      success: true,
      user,
      token: appToken,
    });
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid Google Token",
    });
  }
});

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });