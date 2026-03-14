import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Output Node"
      inputs={[{ id: 'value' }]}
      outputs={[]}
    >
      <div style={{ padding: '5px 0' }}>
        <label style={{ fontSize: '12px', color: '#aaa' }}>Name:</label>
        <input
          type="text"
          defaultValue={data?.outputName || 'output_0'}
          style={{
            width: '100%',
            background: '#2a2a4e',
            border: '1px solid #4a9eff',
            borderRadius: '6px',
            color: 'white',
            padding: '5px',
            marginTop: '3px',
          }}
        />
        <label style={{ fontSize: '12px', color: '#aaa', marginTop: '8px', display: 'block' }}>Type:</label>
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
          <option value="text">Text</option>
          <option value="file">File</option>
        </select>
      </div>
    </BaseNode>
  );
};