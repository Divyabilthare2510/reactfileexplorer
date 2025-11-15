import React, { useState } from "react";
import { Folder, File } from "lucide-react";
 
const initialFS = {
  name: "root",
  type: "folder",
  children: [
    {
      name: "Documents",
      type: "folder",
      children: [
        { name: "Resume.pdf", type: "file", content: "Sample PDF content" },
      ],
    },
    {
      name: "Images",
      type: "folder",
      children: [
        { name: "photo.png", type: "file", content: "Binary image data" },
      ],
    },
  ],
};
 
export default function App() {
  const [fs] = useState(initialFS);
  const [selected, setSelected] = useState(null);
  const [viewContent, setViewContent] = useState(null);
 
const Tree = ({ node, path, defaultOpen = false }) => {
  const [open, setOpen] = useState(defaultOpen);
 
  const handleSelect = () => {
    if (node.type === "file") {
      setSelected(path);
      setViewContent(node.content);
    }
  };
 
  return (
    <div className="ml-4">
      <div
        className={`flex items-center gap-2 cursor-pointer p-1 rounded hover:bg-gray-200 ${
          selected === path ? "bg-gray-300" : ""
        }`}
        onClick={() => {
          if (node.type === "folder") {
            setOpen(!open);  
          } else {
            handleSelect();
          }
        }}
      >
        {node.type === "folder" ? <Folder size={16} /> : <File size={16} />}
        <span>{node.name}</span>
      </div>
 
      {open && node.children && (
        <div className="ml-4">
          {node.children.map((child, i) => (
            <Tree key={i} node={child} path={`${path}/${child.name}`} />
          ))}
        </div>
      )}
    </div>
  );
};
 
  return (
    <div className="h-screen flex">
      <div className="w-1/3 border-r p-4 overflow-auto bg-gray-100">
        <h2 className="font-bold text-lg mb-2">File Explorer</h2>
        <Tree node={fs} path="root" defaultOpen={true} />
      </div>
 
      <div className="flex-1 p-4 overflow-auto">
        <h2 className="font-bold text-lg">Viewer</h2>
 
        {viewContent ? (
          <pre className="mt-4 p-4 bg-gray-200 rounded">{viewContent}</pre>
        ) : (
          <p className="text-gray-600 mt-4">Select a file to view its content.</p>
        )}
      </div>
    </div>
  );
}
 