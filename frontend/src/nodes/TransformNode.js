import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Transform Node"
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'output' }]}
    >
      <div style={{ padding: '5px 0' }}>
        <label style={{ fontSize: '12px', color: '#aaa' }}>Transform Type:</label>
        <select
          style={{
            width: '100%',
            background: '#2a2a4e',
            border: '1px solid #4a9eff',
            borderRadius: '6px',
            color: 'white',
            padding: '5px',
            marginTop: '3px',
          }}
        >
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="reverse">Reverse</option>
          <option value="trim">Trim</option>
        </select>
        <div style={{
          background: '#2a2a4e',
          borderRadius: '6px',
          padding: '8px',
          marginTop: '8px',
          fontSize: '11px',
          color: '#4a9eff'
        }}>
          <div>↙ Input</div>
          <div style={{ color: '#aaa', marginTop: '4px' }}>↗ Transformed Output</div>
        </div>
      </div>
    </BaseNode>
  );
};