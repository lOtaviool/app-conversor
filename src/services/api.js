const BASE_URL = "https://api.exchangerate-api.com/v4/latest";

export async function exchangeRateApi(currency) {
  try {
    const response = await fetch(`${BASE_URL}/${currency}`);
    const data = await response.json();
    return data;
  } catch (err) {
    console.log(err);
  }
}
