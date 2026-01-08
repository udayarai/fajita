const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
import { responseHandler } from "./restaurants";

export async function uploadSingleImage(formData) {
  const requestOptions = {
    method: 'POST',
    body: formData,
  };

  const res = await fetch(`${BACKEND_URL}/upload/image`, requestOptions);

  return responseHandler(res);
}
