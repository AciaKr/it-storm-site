import {TypeType} from "./type.type";

export type RequestType = {
  name: string,
  phone: string,
  type: TypeType,
  service?: string,
}
