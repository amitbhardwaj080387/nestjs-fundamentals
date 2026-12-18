import { Injectable } from '@nestjs/common';

@Injectable()
export class DummyService {
  sampleFunc() {
    return 'work done';
  }
}
