export default function AuroraBlobs({ className = "" }) {
  return (
    <div className={"absolute inset-0 overflow-hidden " + className}>
      <div className="aurora a1" />
      <div className="aurora a2" />
      <div className="aurora a3" />
    </div>
  );
}
