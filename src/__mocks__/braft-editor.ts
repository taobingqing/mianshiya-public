const BraftEditor = {
  createEditorState: (content: string) => ({
    toText: () => content || '',
  }),
};

export default BraftEditor;
