export async function submitFeedback(formData) {
  const name = formData.get('name');
  const message = formData.get('message');
  
  // Simulate a network request or server action delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  console.log('Feedback submitted:', { name, message });
  return { success: true, message: `Thank you, ${name || 'user'}, for your feedback!` };
}
