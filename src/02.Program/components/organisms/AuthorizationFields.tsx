import { Descriptions } from "antd";

export const AuthorizationFields = () => {
  return (
    <Descriptions className="custom-descriptions" bordered column={1} size="small">
      <Descriptions.Item label="Transacción">{`#Transaccion`}</Descriptions.Item>
      <Descriptions.Item label="N° Autorización">
        <strong>{"#authorizationNumber"}</strong>
      </Descriptions.Item>
    </Descriptions>
  );
};
