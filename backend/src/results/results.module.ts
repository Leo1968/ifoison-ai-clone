import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Result } from './result.entity';
// import { ResultsService } from './results.service';
// import { ResultsController } from './results.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Result])],
  providers: [],
  controllers: [],
  exports: [TypeOrmModule],
})
export class ResultsModule {}
