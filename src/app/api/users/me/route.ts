import { getDataFromToken } from "@/src/helpers/getTokenData";
import { NextRequest, NextResponse } from "next/server";
import User from "@/src/models/userModel";
import { connect } from "@/src/dbConfig/dbConfig";

connect();


export async function GET(request: NextRequest) {

    try {
        const userID = getDataFromToken(request);
        const user = await User.findOne({_id: userID}).select("-password");
        return NextResponse.json({
            message: "user found",
            data: user,
        });
    }catch(error) {
        if (error instanceof Error) {
            return NextResponse.json({ error: error.message },
                {status: 400}
            )
        }
    } 
}