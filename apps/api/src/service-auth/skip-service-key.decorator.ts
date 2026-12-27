import { SetMetadata } from '@nestjs/common';

export const SKIP_SERVICE_KEY = 'skipServiceKey';

// для маршрутов, куда ходит не web (проверка здоровья от Render)
export const SkipServiceKey = () => SetMetadata(SKIP_SERVICE_KEY, true);
