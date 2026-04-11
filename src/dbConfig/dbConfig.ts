import mongoose from "mongoose";

export async function connect() {
  try {
    mongoose.connect(process.env.MONGO_URI!);
    const connection = mongoose.connection;

    connection.on("connected", () => {
      console.log("MongoDB connected successfully");
    });

    connection.on("error", (err) => {
      console.log(
        "MongoDB connection error. Please make sure MongoDB is running. " + err,
      );
      mongoose
        .connect("mongodb://localhost:27017/next-app")
        .then(() => console.info("MongoDB connected to local server"))
        .catch(() => {
          process.exit();
        });
    });
  } catch (err) {
    console.log("Something went wrong");
    console.error(err);
  }
}
