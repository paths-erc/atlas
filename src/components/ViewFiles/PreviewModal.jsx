import React, { Component } from 'react';
import { Card, CardImg, Modal, ModalFooter, ModalBody } from 'reactstrap';

import Database from '../Services/Database/Database';
import Caption from './Caption';

const { thumb: THUMB, card: CARD, full: FULL } = Database.IMAGE_PRESETS;

// The card shows a right-sized derived image (preset `card`, then `thumb` if it is not
// available) and the modal the `full` preset, then `card`. The original file is never
// requested: BraDypUS does not send it to anonymous visitors.
export default class PreviewModal extends Component {

  constructor(props) {
    super(props);
    this.state = {
      modal: false,
      cardFailed: false,
      fullFailed: false
    };

    this.toggle = this.toggle.bind(this);
  }

  toggle() {
    this.setState({
      modal: !this.state.modal
    });
  }

  render(){
    const { file } = this.props;
    const { cardFailed, fullFailed } = this.state;
    const cardSrc = Database.getFileUrl(file, cardFailed ? THUMB : CARD);
    const fullSrc = Database.getFileUrl(file, fullFailed ? CARD : FULL);

    return (
      <div>
        <Card className="mt-1">
          <CardImg top
              width="100%"
              src={cardSrc}
              alt={file.description || file.filename || ''}
              loading="lazy"
              style={{ cursor: 'zoom-in' }}
              onError={() => { if (!cardFailed) this.setState({ cardFailed: true }); }}
              onClick={this.toggle} />
          <Caption text={file.description} attribution={file.attribution} />
        </Card>

        <Modal isOpen={this.state.modal} toggle={this.toggle} size="lg">
          <ModalBody>
            <div>
              <img style={ { width: "100%" } }
                  src={fullSrc}
                  onError={() => { if (!fullFailed) this.setState({ fullFailed: true }); }}
                  alt={ file.description || file.filename || '' } />
            </div>
          </ModalBody>
          <ModalFooter><Caption text={file.description} attribution={file.attribution} /></ModalFooter>
        </Modal>
      </div>
    );
  }
}
