import { BaseNode } from './BaseNode';

export const ApiNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="API Node"
      inputs={[{ id: 'input' }]}
      outputs={[{ id: 'response' }, { id: 'error' }]}
    >
      <div style={{ padding: '5px 0' }}>
        <label style={{ fontSize: '12px', color: '#aaa' }}>Method:</label>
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
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
        <label style={{ fontSize: '12px', color: '#aaa', marginTop: '8px', display: 'block' }}>URL:</label>
        <input
          type="text"
          defaultValue={data?.url || 'https://api.example.com'}
          style={{
            width: '100%',
            background: '#2a2a4e',
            border: '1px solid #4a9eff',
            borderRadius: '6px',
            color: 'white',
            padding: '5px',
            marginTop: '3px',
          }}
          placeholder="Enter API URL..."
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
          <div style={{ color: '#aaa', marginTop: '4px' }}>↗ Response</div>
          <div style={{ color: '#aaa' }}>↗ Error</div>
        </div>
      </div>
    </BaseNode>
  );
};