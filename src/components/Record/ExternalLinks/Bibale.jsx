import React from 'react';
import { ListGroupItem } from 'reactstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';


export default function Bibale(props) {

  if ( props.tb !== 'authors' || !props.data || !props.data.val || String(props.data.val).trim() === '' ) {
    return null;
  }

  const id = String(props.data.val).trim();

  return (
    <ListGroupItem>
      <a href={`https://bibale.irht.cnrs.fr/${encodeURIComponent(id)}`} target="_blank" rel="noopener noreferrer">
        <FontAwesomeIcon icon="external-link-alt" /> Bibale {id}
      </a>
    </ListGroupItem>
  );
}
