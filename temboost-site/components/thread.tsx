/** A thin line that draws itself between two sections and ends in a node, so the page reads as one connected flow. */
export function Thread() {
  return (
    <div aria-hidden="true" className="thread">
      <span className="thread-line" />
      <i className="thread-node" />
    </div>
  );
}
