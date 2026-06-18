function FadeIn({ children, delay = 0, className = "" }) {
  return (
    <div className={className} style={{ animation: "fadeUp 0.9s ease forwards", animationDelay: `${delay}ms`, opacity: 0 }}>
      {children}
    </div>
  );
}

export default FadeIn