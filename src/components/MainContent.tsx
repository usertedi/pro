import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const MainContentContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  background: linear-gradient(180deg, #121212 0%, #000000 100%);
`;

const ContentTabs = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 32px;
`;

const Tab = styled.button<{ active?: boolean }>`
  background: ${props => props.active ? '#fff' : 'transparent'};
  color: ${props => props.active ? '#000' : '#fff'};
  border: 1px solid ${props => props.active ? '#fff' : '#535353'};
  border-radius: 20px;
  padding: 8px 16px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: ${props => props.active ? '#fff' : '#282828'};
  }
`;

const Section = styled.div`
  margin-bottom: 48px;
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: 700;
  color: #fff;
`;

const ShowAllLink = styled.a`
  color: #b3b3b3;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  
  &:hover {
    color: #fff;
    text-decoration: underline;
  }
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 24px;
`;

const Card = styled(motion.div)`
  background: #181818;
  border-radius: 8px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: #282828;
    transform: translateY(-4px);
  }
`;

const CardImage = styled.div<{ bgColor: string }>`
  width: 100%;
  aspect-ratio: 1;
  border-radius: 4px;
  background: ${props => props.bgColor};
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: bold;
  color: #fff;
  position: relative;
  overflow: hidden;
`;

const CardBadge = styled.div<{ color: string }>`
  position: absolute;
  bottom: 8px;
  left: 8px;
  background: ${props => props.color};
  color: #fff;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 10px;
  font-weight: 600;
`;

const CardNumber = styled.div`
  position: absolute;
  bottom: 8px;
  right: 8px;
  background: #1DB954;
  color: #fff;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
`;

const CardTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  margin-bottom: 8px;
`;

const CardDescription = styled.p`
  font-size: 14px;
  color: #b3b3b3;
  line-height: 1.4;
`;

const RadioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 16px;
`;

const RadioCard = styled.div<{ bgColor: string }>`
  background: ${props => props.bgColor};
  border-radius: 8px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  aspect-ratio: 1;
  
  &:hover {
    transform: scale(1.05);
  }
`;

const RadioLogo = styled.div`
  font-size: 24px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 8px;
`;

const RadioText = styled.div`
  color: #fff;
  font-size: 12px;
  font-weight: 600;
`;

const MainContent: React.FC = () => {
  const madeForYouItems = [
    {
      id: 1,
      title: 'Daily Mix 1',
      description: 'Rophnan, Yohana, Zerubabel Mola and...',
      bgColor: '#1DB954',
      badge: 'Daily Mix',
      number: '01'
    },
    {
      id: 2,
      title: 'Daily Mix 2',
      description: 'Imagine Dragons, Twenty One Pilots,...',
      bgColor: '#FF6B6B',
      badge: 'Daily Mix',
      number: '02'
    },
    {
      id: 3,
      title: 'Discover Weekly',
      description: 'Your shortcut to hidden gems, deep cuts, and...',
      bgColor: '#4ECDC4',
      badge: 'DISCOVER WEEKLY'
    },
    {
      id: 4,
      title: 'Release Radar',
      description: 'Catch all the latest music from artists you follow,...',
      bgColor: '#45B7D1',
      badge: 'Release Radar'
    }
  ];

  const radioColors = ['#FF6B6B', '#FFB3BA', '#87CEEB', '#FFD93D', '#98FB98', '#D2691E'];

  return (
    <MainContentContainer>
      <ContentTabs>
        <Tab active>All</Tab>
        <Tab>Music</Tab>
      </ContentTabs>
      
      <Section>
        <SectionHeader>
          <SectionTitle>Made For Tedi</SectionTitle>
          <ShowAllLink>Show all</ShowAllLink>
        </SectionHeader>
        <CardsGrid>
          {madeForYouItems.map((item) => (
            <Card
              key={item.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <CardImage bgColor={item.bgColor}>
                {item.title.charAt(0)}
                <CardBadge color="#1DB954">{item.badge}</CardBadge>
                {item.number && <CardNumber>{item.number}</CardNumber>}
              </CardImage>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </Card>
          ))}
        </CardsGrid>
      </Section>
      
      <Section>
        <SectionHeader>
          <SectionTitle>Popular radio</SectionTitle>
          <ShowAllLink>Show all</ShowAllLink>
        </SectionHeader>
        <RadioGrid>
          {radioColors.map((color, index) => (
            <RadioCard
              key={index}
              bgColor={color}
            >
              <RadioLogo>RADIO</RadioLogo>
              <RadioText>RADIO</RadioText>
            </RadioCard>
          ))}
        </RadioGrid>
      </Section>
    </MainContentContainer>
  );
};

export default MainContent; 