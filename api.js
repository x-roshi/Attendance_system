const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwX20nqT4bGnUfN-wCW1WS1MgAt_RERpTw_gKyKmhUtjYGahmDyOI49hweuoS4EQLoDMw/exec";

async function sendData(action, payload) {
  const res = await fetch(SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify({ action: action, ...payload })
  });
  return await res.json();
}
