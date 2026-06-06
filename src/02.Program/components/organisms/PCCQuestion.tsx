import { Form, Switch } from "antd";
import { CheckOutlined, CloseOutlined } from "@ant-design/icons";

export const PCCQuestion = () => {
  const styleFormItem = {
    labelCol: {
      xs: { span: 14 },
      sm: { span: 14 },
      md: { span: 14 },
      lg: { span: 14 },
    },
    wrapperCol: {
      xs: { span: 10 },
      sm: { span: 10 },
      md: { span: 10 },
      lg: { span: 10 },
    },
  };
  return (
    <Form.Item
      {...styleFormItem}
      className="form__item form__item--itemGroup"
      label="¿Es usted el titular de los fondos?"
      name="inptPCCHolder"
      valuePropName="checked"
      tooltip="El titular de los fondos es la persona propietaria del dinero involucrado en la operación."
    >
      <Switch checkedChildren={<CheckOutlined />} unCheckedChildren={<CloseOutlined />} />
    </Form.Item>
  );
};
