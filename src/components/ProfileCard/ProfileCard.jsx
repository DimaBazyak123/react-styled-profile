import styled from "styled-components";

const Card = styled.div`
  width: 350px;
  background: white;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0,0,0,0.12);
  text-align: center;
`;

const Image = styled.img`
  width: 100%;
  height: 260px;
  object-fit: cover;
`;

const Content = styled.div`
  padding: 25px;
`;

const Name = styled.h2`
  color: #27374d;
  margin-bottom: 12px;
`;

const Description = styled.p`
  color: #526d82;
  line-height: 1.5;
`;

const Button = styled.button`
  margin-top: 20px;
  padding: 12px 24px;
  border: none;
  border-radius: 12px;
  background: #27374d;
  color: white;
  cursor: pointer;
  font-size: 16px;

  &:hover {
    background: #526d82;
  }
`;

function ProfileCard() {
  return (
    <Card>
      <Image
        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500"
        alt="profile"
      />

      <Content>
        <Name>Базяк Дмитро</Name>

        <Description>
          Frontend-розробник, який вивчає React,
          styled-components та сучасні технології веб-розробки.
        </Description>

        <Button
          onClick={() => alert("Кнопка працює!")}
        >
          Дізнатися більше
        </Button>
      </Content>
    </Card>
  );
}

export default ProfileCard;
