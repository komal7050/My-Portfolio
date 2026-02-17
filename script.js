// simple fade animation on load
window.addEventListener('load',()=>{
document.body.style.opacity='1';
}); 
function openProject(project) {
  if (project === 'portfolio') {
    window.open('https://your-portfolio-link.com', '_blank');
  }
  if (project === 'ecommerce') {
    window.open('https://your-ecommerce-link.com', '_blank');
  }
  if (project === 'blog') {
    window.open('https://your-blog-link.com', '_blank');
  }
}
