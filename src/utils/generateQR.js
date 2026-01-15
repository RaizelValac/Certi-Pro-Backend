const QRCode = require('qrcode');

/**
 * Generate QR code as data URL
 * @param {string} certificateCode - The certificate code to encode
 * @returns {Promise<string>} - QR code as base64 data URL
 */
const generateQRCode = async (certificateCode) => {
  try {
    const verificationUrl = `${process.env.QR_BASE_URL}/${certificateCode}`;
    
    const qrDataUrl = await QRCode.toDataURL(verificationUrl, {
      width: 200,
      margin: 2,
      color: {
        dark: '#1a56db',
        light: '#ffffff'
      },
      errorCorrectionLevel: 'M'
    });
    
    return qrDataUrl;
  } catch (error) {
    console.error('QR Code generation error:', error);
    throw new Error('Failed to generate QR code');
  }
};

/**
 * Generate QR code as buffer (for file saving)
 * @param {string} certificateCode - The certificate code to encode
 * @returns {Promise<Buffer>} - QR code as buffer
 */
const generateQRCodeBuffer = async (certificateCode) => {
  try {
    const verificationUrl = `${process.env.QR_BASE_URL}/${certificateCode}`;
    
    const qrBuffer = await QRCode. toBuffer(verificationUrl, {
      width: 200,
      margin: 2,
      color: {
        dark: '#1a56db',
        light: '#ffffff'
      },
      errorCorrectionLevel: 'M'
    });
    
    return qrBuffer;
  } catch (error) {
    console.error('QR Code generation error:', error);
    throw new Error('Failed to generate QR code');
  }
};

module.exports = {
  generateQRCode,
  generateQRCodeBuffer
};