import { connect } from "@/src/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import User from "@/src/models/userModel";
import { sendEmail } from "@/src/helpers/mailer";

connect();

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { email } = reqBody;

    console.log(email);

    const user = await User.findOne({
      email,
    });

    if (!user) {
      return NextResponse.json({ error: "Please sign up" }, { status: 400 });
    }

    const sentMessageInfo = await sendEmail({
      email,
      emailType: "Reset password",
      userId: user._id,
    });
    const messageId = sentMessageInfo?.messageId;

    if (!messageId) {
      return NextResponse.json(
        {
          message: "Email not sent, please try again",
          success: false,
        },
        { status: 500 },
      );
    }
    return NextResponse.json({
      message: "Email sent successfully, please check your inbox",
      success: true,
    });
  } catch (error) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  }
}
