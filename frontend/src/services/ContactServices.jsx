export const sendContactForm = async (formData) => {
  try {
    // Simulasi pengiriman form
    console.log('Sending contact form:', formData);
    
    // Di sini nanti bisa ditambahkan logic untuk mengirim data ke backend
    // Contoh: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) });
    
    return { success: true, message: 'Message sent successfully!' };
  } catch (error) {
    console.error('Error sending contact form:', error);
    return { success: false, message: 'Failed to send message.' };
  }
};
