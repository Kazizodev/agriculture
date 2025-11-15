import Form from '@/components/pages/dashboard/new/plantation-form'
import BackButton from '@/components/ui/extensions/dashboard-button'
import { PageHeader, PageHeaderContent, PageHeaderTitle, PageHeaderDescription } from '@/components/ui/extensions/page-header'

const PlantationFormPage = () => {
    return (
        <div className="space-y-4 md:space-y-6 lg:space-y-8">
            <BackButton />

            <PageHeader>
                <PageHeaderContent>
                    <PageHeaderTitle>Add Plantation</PageHeaderTitle>
                    <PageHeaderDescription>Create a new plantation by providing the necessary details below.</PageHeaderDescription>
                </PageHeaderContent>
            </PageHeader>

            <Form />

            {/* <Card>
                <CardHeader>
                    <CardTitle>{editingFarm ? 'Edit Farm' : 'Create New Farm'}</CardTitle>
                    <CardDescription>{editingFarm ? 'Update farm details and modify the farm boundaries on the map' : 'Enter farm details and draw the farm boundaries on the map'}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="md:grid-cols-1` grid grid-cols-1 gap-6">
                        <div className="space-y-4">
                            <div>
                                <Label htmlFor="farmName">Farm Name *</Label>
                                <Input id="farmName" value={formData.name} onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))} placeholder="Enter farm name" className="mt-1" />
                            </div>

                            <div>
                                <Label htmlFor="farmDescription">Description (Optional)</Label>
                                <Textarea
                                    id="farmDescription"
                                    value={formData.description}
                                    onChange={e => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                    placeholder="Enter farm description"
                                    className="mt-1"
                                />
                            </div>

                            {formData.geoJson && formData.geoJson.features && formData.geoJson.features.length > 0 && (
                                <div className="bg-muted rounded-lg p-4">
                                    <h4 className="mb-2 font-semibold">Farm Area Information</h4>
                                    <p className="text-muted-foreground text-sm">Areas drawn: {formData.geoJson.features.length}</p>
                                    <p className="text-muted-foreground text-sm">Estimated area: {formatArea(calculateGeoJSONArea(formData.geoJson))}</p>
                                </div>
                            )}

                            <div className="flex gap-2">
                                <Button onClick={handleCreateFarm}>{editingFarm ? 'Update Farm' : 'Create Farm'}</Button>
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        setEditingFarm(null)
                                        setFormData({ name: '', description: '', geoJson: null })
                                    }}>
                                    Cancel
                                </Button>
                            </div>
                        </div>

                        <div>
                            <Label>Draw Farm Boundaries *</Label>
                            <p className="text-muted-foreground mb-3 text-sm">Use the drawing tools on the map to outline your farm areas</p>
                            <DrawableFarmMap onGeoJsonChange={handleGeoJsonChange} initialGeoJson={formData.geoJson} className="h-[400px]" />
                        </div>
                    </div>
                </CardContent>
            </Card> */}
        </div>
    )
}

export default PlantationFormPage
