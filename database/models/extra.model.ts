import { model, models, Schema, Document } from "mongoose";

const extraSchema = new Schema({
  aboutMe: {
    type: String,
    required: false,
  },
  name: {
    type: String,
    required: false,
  },
  title: {
    type: String,
    required: false,
  },
  email: {
    type: String,
    required: false,
  },
});
const Extra = models.Extras || model("Extras", extraSchema);
export default Extra;
export interface IExtra extends Document {
  aboutMe: string;
  name: string;
  title: string;
  email: string;
  _id: string;
}
