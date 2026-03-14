import { BaseNode } from './BaseNode';

export const MathNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Math Node"
      inputs={[{ id: 'a' }, { id: 'b' }]}
      outputs={[{ id: 'result' }]}
    >
      <div style={{ padding: '5px 0' }}>
        <label style={{ fontSize: '12px', color: '#aaa' }}>Operation:</label>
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
          <option value="add">Add (+)</option>
          <option value="subtract">Subtract (-)</option>
          <option value="multiply">Multiply (×)</option>
          <option value="divide">Divide (÷)</option>
        </select>
        <div style={{
          background: '#2a2a4e',
          borderRadius: '6px',
          padding: '8px',
          marginTop: '8px',
          fontSize: '11px',
          color: '#4a9eff'
        }}>
          <div>↙ Input A</div>
          <div>↙ Input B</div>
          <div style={{ color: '#aaa', marginTop: '4px' }}>↗ Result</div>
        </div>
      </div>
    </BaseNode>
  );
};