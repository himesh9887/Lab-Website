export const fadeInUp = (index = 0) => ({
  style: {
    animation: `rise 0.7s ease ${index * 90}ms both`
  }
});

export const cardHover =
  'transition duration-300 hover:-translate-y-1 hover:shadow-soft motion-reduce:hover:translate-y-0';
