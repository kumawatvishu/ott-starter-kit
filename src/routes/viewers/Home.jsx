import React from 'react'
import { Chip } from "@nextui-org/react";
import { ContentCarousel } from '../../components/ContentCarousel'
import { useContent } from '../../providers/AppProvider/hooks';

export default function Home() {
    const allContent = useContent();
    const horror = useContent("horror");
    return (
        <div>
            <h1><b>Trending Now</b></h1>
            <ContentCarousel
                items={horror}
                renderItem={(item) => {
                    return (
                        <div>
                            <img src={item.thumbnail} />
                            <h3>{item.title}</h3>
                            <Chip>{item.type}</Chip>
                            <div>{item.genre}</div>
                        </div>
                    );
                }}
            />
            <h1><b>Top 20 in the U.S. Today</b></h1>
            <ContentCarousel  items={allContent} />
            <h1><b>Golden Globe Award-Winning TV Show</b></h1>
            <ContentCarousel
                items={horror}
                renderItem={(item) => {
                    return (
                        <div>
                            <img src={item.thumbnail} />
                            <h3>{item.title}</h3>
                            <Chip>{item.type}</Chip>
                            <div>{item.genre}</div>
                        </div>
                    );
                }}
            />
        </div>
    )
}
