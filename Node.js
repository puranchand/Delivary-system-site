const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());

app.post('/api/verify-recaptcha', async (req, res) => {
  const { token } = req.body;
  const secretKey = '6Le7wb4qAAAAAEYl8F0ODLzzP_C_GQE8cX_I29tm'; // Your secret key from Google reCAPTCHA

  try {
    const response = await axios.post(`https://www.google.com/recaptcha/api/siteverify`, null, {
      params: {
        secret: secretKey,
        response: token,
      },
    });

    const { success, score } = response.data;
    if (success) {
      res.json({ message: 'reCAPTCHA verified successfully', score });
    } else {
      res.status(400).json({ message: 'reCAPTCHA verification failed', error: response.data['error-codes'] });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

app.listen(5173, () => {
  console.log('Server running on http://localhost:5173');
});
