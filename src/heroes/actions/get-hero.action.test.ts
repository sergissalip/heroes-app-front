import { describe, expect, test } from "vitest";
import { getHeroAction } from "./get-hero.action";

describe('Get hero action', () => {

    test('should fetch hero data and return with complete image url', async () => {

        const result = await getHeroAction('clark-kent');
        const resultImageUrl = result?.image;

        expect(result).toBeDefined();
        expect(result.name).toBe('Clark Kent');
        expect(resultImageUrl).toContain('http');
    });

    test('should throw an error if hero is not found', async () => {
        await getHeroAction('clark-kent2').catch((error) => {

            expect(error).toBeDefined();
            expect(error.message).toBe('Request failed with status code 404');
        });

    });

});