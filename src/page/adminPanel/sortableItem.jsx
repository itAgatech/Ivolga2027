import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card, Form } from 'react-bootstrap';

export function SortableItem({ id, item, index, handleInputChange, handleImageChange }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  };

  return (
    <Card ref={setNodeRef} style={style} {...attributes} {...listeners} className='cart'>
      <div>
      <Card.Img variant="top" src={item.img} className='cart_img' />
      <Card.Img variant="top" src={item.imgMob} className='cart_img' />
      </div>
      <Card.Body>
        <Form.Group controlId={`formTitle${index}`}>
          <Form.Label>Title</Form.Label>
          <Form.Control
            as="textarea"
            onClick={(e)=>console.log(e)} 
            value={item.title}
            onChange={(event) => handleInputChange(index, 'title', event.target.value)}
          />
        </Form.Group>
        <Form.Group controlId={`formText1${index}`}>
          <Form.Label>Text 1</Form.Label>
          <Form.Control
            type="text"
            value={item.text1}
            onChange={(event) => handleInputChange(index, 'text1', event.target.value)}
          />
        </Form.Group>
        <Form.Group controlId={`formText2${index}`}>
          <Form.Label>Text 2</Form.Label>
          <Form.Control
            type="text"
            value={item.text2}
            onChange={(event) => handleInputChange(index, 'text2', event.target.value)}
          />
        </Form.Group>
        <Form.Group controlId={`formImg${index}`}>
          <Form.Label>Image</Form.Label>
          <Form.Control
            type="file"
            onChange={(event) => handleImageChange(index, 'img', event)}
          />
        </Form.Group>
        <Form.Group controlId={`formImgMob${index}`}>
          <Form.Label>Mobile Image</Form.Label>
          <Form.Control
            type="file"
            onChange={(event) => handleImageChange(index, 'imgMob', event)}
          />
        </Form.Group>
      </Card.Body>
    </Card>
  );
}
