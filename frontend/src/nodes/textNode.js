import { useState, useEffect } from 'react';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '');
  const [variables, setVariables] = useState([]);

  useEffect(() => {
    // Find all {{ variable }} patterns in text
    const regex = /\{\{\s*(\w+)\s*\}\}/g;
    const found = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
      found.push(match[1]);
    }
    setVariables(found);
  }, [text]);

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text Node"
      inputs={variables.map(v => ({ id: v }))}
      outputs={[{ id: 'output' }]}
    >
      <div style={{ padding: '5px 0' }}>
        <label style={{ fontSize: '12px', color: '#aaa' }}>Text:</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            width: '100%',
            minHeight: '80px',
            background: '#2a2a4e',
            border: '1px solid #4a9eff',
            borderRadius: '6px',
            color: 'white',
            padding: '5px',
            marginTop: '3px',
            resize: 'both',
            fontFamily: 'Arial, sans-serif',
          }}
          placeholder="Enter text... Use {{ variable }} for inputs"
        />
        {variables.length > 0 && (
          <div style={{ marginTop: '8px' }}>
            <label style={{ fontSize: '12px', color: '#aaa' }}>Variables:</label>
            {variables.map(v => (
              <div key={v} style={{
                fontSize: '11px',
                color: '#4a9eff',
                padding: '2px 0'
              }}>
                ↙ {v}
              </div>
            ))}
          </div>
        )}
      </div>
    </BaseNode>
  );
};