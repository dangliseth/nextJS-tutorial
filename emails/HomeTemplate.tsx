import {
  Html,
  Body,
  Preview,
  Container,
  Tailwind,
} from "@react-email/components";

const HomeTemplate = () => {
  return (
    <Html>
      <Preview>Get Started.</Preview>
      <Tailwind>
        <Body>
          <Container>Hello.</Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default HomeTemplate;
