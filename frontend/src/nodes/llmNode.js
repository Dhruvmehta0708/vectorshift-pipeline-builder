import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="LLM Node"
      inputs={[
        { id: 'system' },
        { id: 'prompt' },
      ]}
      outputs={[{ id: 'response' }]}
    >
      <div style={{ padding: '5px 0' }}>
        <p style={{ 
          fontSize: '12px', 
          color: '#aaa',
          margin: '0',
          textAlign: 'center' 
        }}>
          Language Model
        </p>
        <div style={{
          background: '#2a2a4e',
          borderRadius: '6px',
          padding: '8px',
          marginTop: '8px',
          fontSize: '11px',
          color: '#4a9eff'
        }}>
          <div>↙ System Prompt</div>
          <div>↙ User Prompt</div>
          <div style={{ color: '#aaa', marginTop: '4px' }}>↗ Response</div>
        </div>
      </div>
    </BaseNode>
  );
};