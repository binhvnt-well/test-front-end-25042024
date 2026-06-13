import React, { useCallback, useMemo, useState } from 'react';
import { Container, Row, Col, Card, Modal, Button, Form } from 'react-bootstrap';
import Image from 'next/image';

import { useAlbums } from '@/base/hooks/useAlbums';
import { Photos } from '@/base/types/albums';
import Loading from '../loader/index.component';

const AlbumComponent = () => {
  const { albums, loading: albumsLoading, fetchPhotos } = useAlbums();
  const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
  const [photos, setPhotos] = useState<Photos[]>([]);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [photosLoading, setPhotosLoading] = useState(false);

  const handleAlbumClick = useCallback(
    async (albumId: string) => {
      setPhotosLoading(true);
      setSelectedAlbumId(albumId);
      setSearchKeyword('');
      const result = await fetchPhotos(albumId);
      setPhotos(result);
      setPhotosLoading(false);
    },
    [fetchPhotos],
  );

  const handleCloseModal = useCallback(() => setSelectedAlbumId(null), []);

  const handleSearchChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchKeyword(event.target.value);
  }, []);

  const filteredPhotos = useMemo(
    () => photos.filter((photo) => photo.title.toLowerCase().includes(searchKeyword.toLowerCase())),
    [photos, searchKeyword],
  );

  return (
    <Container>
      <h1 className="text-center my-4">Albums</h1>

      {!albums && <Loading />}
      <Row xs={1} md={2} lg={3} className="g-4 pb-3">
        {albums?.map((album) => (
          <Col key={album.id}>
            <Card
              onClick={() => handleAlbumClick(`${album.id}`)}
              className="cursor-pointer album-card"
              role="button"
              tabIndex={0}
              aria-label={`Open album: ${album.title}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleAlbumClick(`${album.id}`);
                }
              }}
            >
              <Card.Body>
                <Card.Title>{album.title}</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal show={selectedAlbumId !== null} onHide={handleCloseModal} size="lg" aria-labelledby="photos-modal-title">
        <Modal.Header closeButton>
          <Modal.Title id="photos-modal-title">Photos</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group controlId="searchKeyword">
            <Form.Label className="visually-hidden">Search photos</Form.Label>
            <Form.Control
              type="text"
              placeholder="Search photos..."
              value={searchKeyword}
              onChange={handleSearchChange}
              aria-label="Search photos"
            />
          </Form.Group>
          <div className="photo-grid mt-3" role="list">
            {photosLoading || albumsLoading ? (
              <Loading />
            ) : (
              filteredPhotos.map((photo) => (
                <div key={photo.id} className="photo-item" role="listitem">
                  <Image src={photo.thumbnailUrl} width={150} height={150} alt={photo.title} loading="lazy" />
                  <p>{photo.title}</p>
                </div>
              ))
            )}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default AlbumComponent;
