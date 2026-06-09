export function TopBar() {
  return (
    <header className="flex justify-end">
      <div className="flex items-center gap-3">
        <span className="text-xs text-green-600">
          ● Sync Active
        </span>

        <div className="h-8 w-8 rounded-full bg-gray-300" />
      </div>
    </header>
  );
}