import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Filter Node"
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'filtered' }, { id: 'rejected' }]}
    >
      <div style={{ padding: '5px 0' }}>
        <label style={{ fontSize: '12px', color: '#aaa' }}>Condition:</label>
        <input
          type="text"
          defaultValue={data?.condition || 'value > 0'}
          style={{
            width: '100%',
            background: '#2a2a4e',
            border: '1px solid #4a9eff',
            borderRadius: '6px',
            color: 'white',
            padding: '5px',
            marginTop: '3px',
          }}
          placeholder="Enter condition..."
        />
        <div style={{
          background: '#2a2a4e',
          borderRadius: '6px',
          padding: '8px',
          marginTop: '8px',
          fontSize: '11px',
          color: '#4a9eff'
        }}>
          <div>↙ Input</div>
          <div style={{ color: '#aaa', marginTop: '4px' }}>↗ Filtered (pass)</div>
          <div style={{ color: '#aaa' }}>↗ Rejected (fail)</div>
        </div>
      </div>
    </BaseNode>
  );
};