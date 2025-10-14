interface WelcomeProps {
  name: string;
}

function Welcome({ name }: WelcomeProps) {
  return <h2>Hello, {name}!</h2>;
}

export default Welcome;