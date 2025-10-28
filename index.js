require("dotenv").config();

const axios = require("axios");
const verifiedNumber = "254705676454";
const FormData = require("form-data");
const fs = require("fs");
const path = require("path");

async function sendTemplateMessage() {
  const response = await axios({
    url: process.env.WHATSAPP_URL,
    method: "post",
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
      "Content-Type": "application/json",
    },
    data: JSON.stringify({
      messaging_product: "whatsapp",
      to: verifiedNumber,
      type: "template",
      template: {
        name: "hello_world",
        language: {
          code: "en_US",
        },
      },
    }),
  });
  console.log(response.data);
}

async function sendTextMessage() {
  const response = await axios({
    url: process.env.WHATSAPP_URL,
    method: "post",
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
      "Content-Type": "application/json",
    },
    data: JSON.stringify({
      messaging_product: "whatsapp",
      to: verifiedNumber,
      type: "text",
      text: {
        body: "This is a test text message",
      },
    }),
  });
  console.log(response.data);
}

async function sendMediaMessage() {
  const response = await axios({
    url: process.env.WHATSAPP_URL,
    method: "post",
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
      "Content-Type": "application/json",
    },
    data: JSON.stringify({
      messaging_product: "whatsapp",
      to: verifiedNumber,
      type: "image",
      image: {
        link: "https://dummyimage.com/600x400/1244c4/fff.png&text=QuickPrimeTech",
        caption: "This is a test media message",
      },
    }),
  });
  console.log(response.data);
}

async function uploadImage() {
  try {
    const data = new FormData();

    const imagePath = path.join(process.cwd(), "assets", "image.png");
    if (!fs.existsSync(imagePath)) {
      throw new Error(`File not found at: ${imagePath}`);
    }

    data.append("messaging_product", "whatsapp");
    data.append("file", fs.createReadStream(imagePath));
    data.append("type", "image/png");

    const response = await axios({
      url: process.env.WHATSAPP_MEDIA_URL,
      method: "post",
      headers: {
        Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
        ...data.getHeaders(),
      },
      data,
    });

    console.log("Uploaded successfully:", response.data);
  } catch (error) {
    console.error("Upload failed:", error.message);
  }
}

// sendMediaMessage();
uploadImage();
