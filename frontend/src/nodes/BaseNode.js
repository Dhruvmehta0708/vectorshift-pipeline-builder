import { Handle, Position } from 'reactflow';

export const BaseNode = ({ id, data, title, inputs = [], outputs = [], children }) => {
  return (
    <div style={{
      background: '#1a1a2e',
      border: '2px solid #4a9eff',
      borderRadius: '12px',
      padding: '15px',
      minWidth: '200px',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      boxShadow: '0 4px 15px rgba(74, 158, 255, 0.3)',
    }}>
      {/* Node Title */}
      <div style={{
        background: '#4a9eff',
        margin: '-15px -15px 10px -15px',
        padding: '8px 15px',
        borderRadius: '10px 10px 0 0',
        fontWeight: 'bold',
        fontSize: '14px',
      }}>
        {title}
      </div>

      {/* Input Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={`${id}-${input.id}`}
          style={{ top: `${30 + (index * 30)}px`, background: '#4a9eff' }}
        />
      ))}

      {/* Node Content */}
      <div>{children}</div>

      {/* Output Handles */}
      {outputs.map((output, index) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={`${id}-${output.id}`}
          style={{ top: `${30 + (index * 30)}px`, background: '#4a9eff' }}
        />
      ))}
    </div>
  );
};