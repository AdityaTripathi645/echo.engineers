export default function AutoScrollRow({ children }) {
  return (
    <div className="cards-marquee">
      <div className="cards-marquee-track">
        <div className="cards-marquee-group">{children}</div>
        <div
          className="cards-marquee-group"
          aria-hidden="true"
          inert={true}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
