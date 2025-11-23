const ErrorRepository = require('../ErrorRepository');

describe('ErrorRepository', () => {
    let errorRepo;

    beforeEach(() => {
        errorRepo = new ErrorRepository();
    });

    test('должен инициализироваться пустым Map', () => {
        expect(errorRepo.errors).toBeInstanceOf(Map);
        expect(errorRepo.errors.size).toBe(0);
    });

    test('addError должен добавлять код ошибки и сообщение', () => {
        errorRepo.addError(404, 'Not Found');
        expect(errorRepo.errors.size).toBe(1);
        expect(errorRepo.errors.get(404)).toBe('Not Found');
    });

    test('addError должен перезаписывать существующий код ошибки', () => {
        errorRepo.addError(404, 'Old Message');
        errorRepo.addError(404, 'New Message');
        expect(errorRepo.errors.size).toBe(1);
        expect(errorRepo.errors.get(404)).toBe('New Message');
    });

    test('translate должен возвращать сообщение для известного кода', () => {
        errorRepo.addError(500, 'Internal Server Error');
        expect(errorRepo.translate(500)).toBe('Internal Server Error');
    });

    test('translate должен возвращать "Unknown error" для неизвестного кода', () => {
        expect(errorRepo.translate(123456)).toBe('Unknown error');
    });

    test('translate должен возвращать "Unknown error" если код не добавлен', () => {
        errorRepo.addError(400, 'Bad Request');
        expect(errorRepo.translate(401)).toBe('Unknown error');
    });

    test('должен корректно обрабатывать несколько ошибок', () => {
        errorRepo.addError(400, 'Bad Request');
        errorRepo.addError(401, 'Unauthorized');
        errorRepo.addError(403, 'Forbidden');
        
        expect(errorRepo.translate(400)).toBe('Bad Request');
        expect(errorRepo.translate(401)).toBe('Unauthorized');
        expect(errorRepo.translate(404)).toBe('Unknown error');
    });
});