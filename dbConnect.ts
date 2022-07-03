import mongoose, {ConnectOptions} from "mongoose";

export const dbConnect = (uri: string) => {
  const connectOptions: ConnectOptions = {}

  mongoose.connect(uri);

  mongoose.connection.on("open", () => {
    console.log("Connected to database");
  })

  mongoose.connection.on("error", (err) => {
    console.log(`\nERROR: ${err}\n`)
  })

  mongoose.connection.on("connection", (err) => {
    console.log("\nConnected to Database");
  })

  mongoose.connection.on("disconnected", (err) => {
    console.log("\nThe Application has been disconnected from the database")
  })
}