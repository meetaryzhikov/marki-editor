const EditorPanel = () => {
  return (
    <div className="flex-1 p-4 bg-white">
      <h2 className="text-lg font-semibold mb-4">Editor</h2>
      <textarea
        className="w-full h-full border border-gray-300 p-2"
        placeholder="Start writing your Markdown here..."
      />
    </div>
  );
};

export default EditorPanel;
