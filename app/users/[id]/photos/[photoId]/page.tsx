interface Props {
  params: { id: number; photoId: number };
}

const PhotoPage = async ({ params }: Props) => {
  const { id } = await params;
  const { photoId } = await params;
  return (
    <div className="text-white">
      PhotoPage {id} {photoId}
    </div>
  );
};

export default PhotoPage;
