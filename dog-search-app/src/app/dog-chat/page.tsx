import { Container } from "@mui/material";
import Navbar from "../../components/Nabar";
import { DogChat } from "../../components/DogChat";

export default function DogChatPage() {
  return (
    <Container>
      <Navbar />
      <DogChat />
    </Container>
  );
}
