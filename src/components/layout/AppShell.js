export default function AppShell({ children, figmaNode, surfaceRef }) {
  return (
    <main className="preview-stage">
      <div
        ref={surfaceRef}
        className="app-shell"
        data-figma-page="🛠️ Userflow и прототипирование"
        data-figma-node={figmaNode}
      >
        {children}
      </div>
    </main>
  );
}
