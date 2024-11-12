export const CarouselItem = ({ item }) => {
  return (
    <div>
      <img src={item.thumbnail} />
      <h3>{item.title}</h3>
      <div>{item.type}</div>
      <div>{item.genre}</div>
    </div>
  );
};
