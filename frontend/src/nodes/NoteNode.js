import { BaseNode } from './BaseNode';

export const NoteNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Note Node"
      inputs={[]}
      outputs={[]}
    >
      <div style={{ padding: '5px 0' }}>
        <textarea
          defaultValue={data?.note || 'Add your note here...'}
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
        />
      </div>
    </BaseNode>
  );
};