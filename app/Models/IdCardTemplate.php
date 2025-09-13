<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * App\Models\IdCardTemplate
 *
 * @property int $id
 * @property string $name
 * @property string|null $description
 * @property array $layout_config
 * @property string|null $preview_image
 * @property bool $is_active
 * @property \Illuminate\Support\Carbon|null $created_at
 * @property \Illuminate\Support\Carbon|null $updated_at
 * 
 * @method static \Illuminate\Database\Eloquent\Builder|IdCardTemplate newModelQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|IdCardTemplate newQuery()
 * @method static \Illuminate\Database\Eloquent\Builder|IdCardTemplate query()
 * @method static \Illuminate\Database\Eloquent\Builder|IdCardTemplate whereId($value)
 * @method static \Illuminate\Database\Eloquent\Builder|IdCardTemplate whereName($value)
 * @method static \Illuminate\Database\Eloquent\Builder|IdCardTemplate whereDescription($value)
 * @method static \Illuminate\Database\Eloquent\Builder|IdCardTemplate whereLayoutConfig($value)
 * @method static \Illuminate\Database\Eloquent\Builder|IdCardTemplate wherePreviewImage($value)
 * @method static \Illuminate\Database\Eloquent\Builder|IdCardTemplate whereIsActive($value)
 * @method static \Illuminate\Database\Eloquent\Builder|IdCardTemplate whereCreatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|IdCardTemplate whereUpdatedAt($value)
 * @method static \Illuminate\Database\Eloquent\Builder|IdCardTemplate active()
 * @method static \Database\Factories\IdCardTemplateFactory factory($count = null, $state = [])
 * 
 * @mixin \Eloquent
 */
class IdCardTemplate extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'description',
        'layout_config',
        'preview_image',
        'is_active',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'layout_config' => 'array',
        'is_active' => 'boolean',
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Scope a query to only include active templates.
     *
     * @param  \Illuminate\Database\Eloquent\Builder  $query
     * @return \Illuminate\Database\Eloquent\Builder
     */
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }
}